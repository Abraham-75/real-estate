document.getElementById('propertyForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Capture the data from the form
    const propertyData = {
        title: document.getElementById('title').value,
        price: document.getElementById('price').value,
        location: document.getElementById('location').value,
        description: document.getElementById('description').value,
        image: document.getElementById('image').value
    };

    console.log("Property Submitted:", propertyData);

    // Show a success message
    const messageDiv = document.getElementById('message');
    messageDiv.style.color = "green";
    messageDiv.innerText = "Property listed successfully!";

    // Clear the form
    this.reset();
});