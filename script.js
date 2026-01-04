const bankingSystem = {
        person1: {
            name: 'rahul',
            balance: 1000
        },

        person2: {
            name: 'mohan',
            balance: 5000
        },

        transfer(amount, anotherAccount) {
            if (anotherAccount === bankingSystem.person1) {
                bankingSystem.person1.balance = bankingSystem.person1.balance + amount;
                return bankingSystem.person1;
            } else{
                 bankingSystem.person2.balance+=amount;
                  return bankingSystem.person2;
            }
        }
       }

       console.log(bankingSystem.transfer(5000, bankingSystem.person2));
