
    const button = document.getElementById('btn');
    button.addEventListener('click', calculateAmount);
    
    function calculateAmount(e) {
        e.preventDefault();
    
    const roommates = parseInt(document.querySelector('#roommates').value);
    const rent = parseFloat(document.querySelector('#rent').value) || 0;
    const electricity = parseFloat(document.querySelector('#electricity').value) || 0;
    const internet = parseFloat(document.querySelector('#internet').value) || 0;
    const extras = parseFloat(document.querySelector('#extras').value) || 0;
    
        if (!roommates || roommates < 1) {
            Swal.fire({
                icon: "error",
                title: "Error!",
                text: "Please enter your information!"
            });
            return; 
        }
    
        const amountPerPerson = rent / roommates;
        const householdPerPerson = parseFloat(electricity + internet + extras) / roommates;
        const totalSum = amountPerPerson + householdPerPerson;
    
        document.querySelector('#dividedBill').textContent = amountPerPerson.toFixed(2);
        document.querySelector('#dividedHoushold').textContent = householdPerPerson.toFixed(2);
        document.querySelector('#billAndHosholder').textContent = totalSum.toFixed(2);
    
        
       
    }
    
