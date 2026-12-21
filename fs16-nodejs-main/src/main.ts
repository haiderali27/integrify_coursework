const fs = require('fs');
const path = require('path');

const [, , operation, filePath, content] = process.argv;

function listFiles(directory: string) {
  fs.readdir(directory, (err:unknown, files:string []) => {
    if (err) {
      console.error('Error reading directory:', err);
    } else {
      console.log('Files in the directory:');
      files.forEach(file => {
        console.log(file);
      });
    }
  });
}

function readFile(filePath: string) {
  fs.readFile(filePath, 'utf8', (err:unknown, data:string) => {
    if (err) {
      console.error('Error reading file:', err);
    } else {
      console.log('File content:');
      console.log(data);
    }
  });
}

function writeFile(filePath: string, content:string) {
  fs.writeFile(filePath, content, 'utf8', (err: unknown) => {
    if (err) {
      console.error('Error writing to file:', err);
    } else {
      console.log('Content successfully written to the file.');
    }
  });
}

function deleteFile(filePath:string) {
  fs.unlink(filePath, (err: unknown) => {
    if (err) {
      console.error('Error deleting file:', err);
    } else {
      console.log('File successfully deleted.');
    }
  });
}

switch (operation) {
  case 'list':
    listFiles(filePath);
    break;
  case 'read':
    readFile(filePath);
    break;
  case 'write':
    writeFile(filePath, content);
    break;
  case 'delete':
    deleteFile(filePath);
    break;
  default:
    console.error('Invalid operation. Please use "list", "read", "write", or "delete".');
}
