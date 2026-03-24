// KRA eTims Extension for Manager.io - Sales Invoice
// Add "Send to KRA eTims" button

window.addEventListener('load', function () {
  setTimeout(() => {   // Small delay so Manager page fully loads

    // Find where to put the button (bottom actions area)
    const actionsArea = document.querySelector('.actions') || 
                       document.querySelector('.page-actions') || 
                       document.body;

    const button = document.createElement('button');
    button.textContent = '🚀 Send to KRA eTims';
    button.style.cssText = `
      margin: 12px;
      padding: 10px 20px;
      background: #28a745;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 14px;
      cursor: pointer;
    `;

    button.onclick = async function () {
      button.textContent = 'Sending...';
      button.disabled = true;

      // Show what data Manager has (helpful for debugging)
      console.log("=== MANAGER INVOICE DATA ===", window.content || "No content object");

      // Basic payload - you can improve this later
      const payload = {
        tin: "P000000045R",                    // ← Change to your TIN
        bhfId: "00",
        invcNo: document.querySelector('[data-field="number"]')?.innerText || "INV-TEST",
        salesTrnsItems: []                     // We will improve this in next version
      };

      try {
        const response = await fetch('http://localhost:5000/api/sales/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok) {
          alert('✅ Success!\n\n' + JSON.stringify(result, null, 2));
        } else {
          alert('❌ Error from eTims:\n' + (result.message || JSON.stringify(result)));
        }
      } catch (err) {
        alert('❌ Could not reach your SDK server.\n\nMake sure "npm run dev" is running!\n\nError: ' + err.message);
      }

      button.textContent = '🚀 Send to KRA eTims';
      button.disabled = false;
    };

    actionsArea.appendChild(button);
    console.log('✅ eTims button added to Sales Invoice');

  }, 1200);
});
