// Task 3: Create and read files using file system module
const fs = require('fs');

// Create "welcome.txt" with "Hello Node"
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) {
    console.error('Error creating file:', err);
    return;
  }
  console.log('File "welcome.txt" created successfully');
});

// Read and console.log data from hello.txt
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('Contents of hello.txt:');
  console.log(data);
});
