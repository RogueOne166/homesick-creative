/* ==========================================================
   HOMESICK CREATIVE — PRESALE BACKEND

   - Connects to MongoDB
   - Validates email addresses
   - Saves registrations
   - Prevents duplicate registrations
   ========================================================== */

const { MongoClient } = require("mongodb");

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
   02. Handle incoming signup requests
   ========================================================== */

module.exports = async function handler(req, res) {

  // Only accept POST requests
  if (req.method !== "POST") {

    res.setHeader("Allow", "POST");

    return res.status(405).json({
      message: "Method not allowed"
    });

  }


  /* ========================================================
     03. Retrieve and validate the email address
     ======================================================== */

  const { email } = req.body || {};

  if (typeof email !== "string") {

    return res.status(400).json({
      message: "Email address is required"
    });

  }

  // Remove unnecessary spaces and convert to lowercase
  const cleanEmail = email.trim().toLowerCase();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    !emailRegex.test(cleanEmail) ||
    cleanEmail.length > 254
  ) {

    return res.status(400).json({
      message: "Invalid email address"
    });

  }


  /* ========================================================
     04. Access the Homesick Creative database
     ======================================================== */

  try {

    const client = await connectToDatabase();

    const database = client.db("Homesick_Creative");

    const collection = database.collection("waitlist");


    /* ======================================================
       05. Prevent duplicate registrations
       ====================================================== */

    await collection.createIndex(
      {
        email: 1,
        event: 1
      },
      {
        unique: true
      }
    );


    /* ======================================================
       06. Save the registration
       ====================================================== */

    await collection.insertOne({

      email: cleanEmail,

      event: "nye-2027",

      status: "waitlisted",

      createdAt: new Date()

    });


    /* ======================================================
       07. Return a successful response
       ====================================================== */

    return res.status(201).json({

      success: true,

      message: "You're on the list!"

    });

  }


  /* ========================================================
     08. Handle errors
     ======================================================== */

  catch (error) {

    // MongoDB duplicate registration error
    if (error.code === 11000) {

      return res.status(200).json({

        success: true,

        message: "You're already on the list!"

      });

    }

    console.error("Presale registration error:", error);

    return res.status(500).json({

      success: false,

      message: "Unable to register right now"

    });

  }

};
