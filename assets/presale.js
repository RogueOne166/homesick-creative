/* ==========================================================
   HOMESICK CREATIVE — NYE PRESALE POPUP

   - Detects the presale link
   - Automatically opens the signup popup
   - Sends the email address to the backend
   - Displays confirmation or error messages
   ========================================================== */

(() => {

  /* ==========================================================
     01. Detect the presale URL parameter

     Example: index.html?presale=true

     The popup only appears when presale=true is present
     in the URL.
     ========================================================== */

  const dialog = document.querySelector('#presale-dialog');

	// Check if the popup exists on the current page
  if (!dialog) {
       return;
  }
  /* ==========================================================
     02. Select the HTML elements
     ========================================================== */

  const form = dialog.querySelector('form');

  const status = dialog.querySelector('[role=status]');

  const button = form.querySelector('button');


  /* ==========================================================
     03. Automatically open the popup
     ========================================================== */

  
  
  if(!sessionStorage.getItem('presaleShown')) {
  
	  setTimeout(() => {
	  	dialog.showModal();
	  	sessionStorage.setItem('presaleShown', 'true');
	  }, 1200);
  }
	  


  /* ==========================================================
     04. Close the popup

     Allows visitors to close the popup and continue
     browsing the Homesick Creative website.
     ========================================================== */

  dialog.querySelector('.presale-close').addEventListener(
    'click',
    () => {
      dialog.close();
    }
  );


  /* ==========================================================
     05. Handle the signup form submission
     ========================================================== */

  form.addEventListener('submit', async (event) => {

    // Prevent the page from refreshing
    event.preventDefault();

    // Prevent multiple submissions while loading
    button.disabled = true;

    // Display a loading message
    status.textContent = 'Signing you up…';


    /* ========================================================
       06. Send the email address to the backend API
       ======================================================== */

    try {

      const response = await fetch('/api/presale', {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          email: form.elements.email.value
        })

      });

	/* ======================================================
	   07. Check the server response
	   ====================================================== */

	// Read the response returned by the backend
	const responseText = await response.text();

	// Display the response in the browser console
	console.log('HTTP status:', response.status);
	console.log('Server response:', responseText);

	// Check whether the request failed
	if (!response.ok) {

	  throw new Error(`Signup failed: HTTP ${response.status}`);

	}

	// Verify that the backend returned a successful registration
	const data = JSON.parse(responseText);

	if (data.success !== true) {

	  throw new Error('Registration was not confirmed');

	}
	
      /* ======================================================
         08. Successful registration
         ====================================================== */

      // Display the confirmation message
      status.textContent = "You're on the list! We'll be in touch.";

      // Clear the email input
      form.reset();

      // Hide the signup form
      form.hidden = true;

    }


	/* ========================================================
	   09. Handle registration errors
	   ======================================================== */

	catch (error) {

	  // Display the actual error in the developer console
	  console.error('Presale registration error:', error);

	  // Display a friendly message to the visitor
	  status.textContent =
	    'Unable to sign up right now. Please try again.';

	}

    /* ========================================================
       10. Re-enable the signup button

       Runs whether the registration succeeds or fails.
       ======================================================== */

    finally {

      button.disabled = false;

    }

  });

})();
