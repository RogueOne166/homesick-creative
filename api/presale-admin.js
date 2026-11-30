/* ==========================================================
   HOMESICK CREATIVE — PRESALE ADMIN API

   - Protects access using a password
   - Counts registrations
   - Retrieves registered email addresses
   ========================================================== */

const { MongoClient } = require("mongodb");
const { timingSafeEqual } = require("node:crypto");

const uri = process.env.MONGODB_URI;

let connectionPromise;


/* ==========================================================
   01. Connect to MongoDB
   ========================================================== */

async function connectToDatabase() {

  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!connectionPromise) {

    const client = new MongoClient(uri);

    connectionPromise = client.connect().catch((error) => {
      connectionPromise = null;
      throw error;
    });

  }

  return connectionPromise;

}


/* ==========================================================
   02. Handle admin requests
   ========================================================== */

module.exports = async function handler(req, res) {

  // Prevent browsers and proxies from caching private data
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {

    res.setHeader("Allow", "GET");

    return res.status(405).json({
      message: "Method not allowed"
    });

  }


  /* ========================================================
     03. Verify the admin credentials
     ======================================================== */

  const password = process.env.PRESALE_ADMIN_PASSWORD;

  if (!password) {

    return res.status(500).json({
      message: "Admin access is not configured"
    });

  }

  const authorization = req.headers.authorization || "";

  const expectedAuthorization = "Basic " +

    Buffer.from(`admin:${password}`).toString("base64");

  const received = Buffer.from(authorization);
  const expected = Buffer.from(expectedAuthorization);

  const authorized =

    received.length === expected.length &&

    timingSafeEqual(received, expected);

  if (!authorized) {

    res.setHeader(
      "WWW-Authenticate",
      'Basic realm="Homesick Presale"'
    );

    return res.status(401).json({
      message: "Unauthorized access"
    });

  }


  /* ========================================================
     04. Retrieve the waitlist collection
     ======================================================== */

  try {

    const client = await connectToDatabase();

    const database = client.db("Homesick_Creative");

    const collection = database.collection("waitlist");


    /* ======================================================
       05. Count the registrations
       ====================================================== */

    const totalSignups = await collection.countDocuments({

      event: "nye-2027"

    });


    /* ======================================================
       06. Retrieve the registered emails
       ====================================================== */

    const registrations = await collection

      .find({
        event: "nye-2027"
      })

      .project({
        _id: 0,
        email: 1,
        createdAt: 1,
        status: 1
      })

      .sort({
        createdAt: -1
      })

      .toArray();


    /* ======================================================
       07. Return the registration data
       ====================================================== */

    return res.status(200).json({

      event: "nye-2027",

      totalSignups: totalSignups,

      registrations: registrations

    });

  }


  /* ========================================================
     08. Handle errors
     ======================================================== */

  catch (error) {

    console.error("Admin API error:", error);

    return res.status(500).json({

      message: "Unable to retrieve registrations"

    });

  }

};
