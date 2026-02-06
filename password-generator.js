// Task 4: Generate random passwords using generate-password package
// Note: Run "npm install generate-password" before executing this file
const generator = require('generate-password');

// Function to generate a random password
function generatePassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    excludeAmbiguous: true
  });
  return password;
}

// Generate and log a random password
const randomPassword = generatePassword();
console.log('Generated Password:', randomPassword);

// Generate multiple passwords
console.log('\n5 Random Passwords:');
for (let i = 0; i < 5; i++) {
  console.log(`Password ${i + 1}:`, generatePassword());
}
