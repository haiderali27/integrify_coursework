var fs = require('fs');
var path = require('path');
var _a = process.argv, operation = _a[2], filePath = _a[3], content = _a[4];
function listFiles(directory) {
    fs.readdir(directory, function (err, files) {
        if (err) {
            console.error('Error reading directory:', err);
        }
        else {
            console.log('Files in the directory:');
            files.forEach(function (file) {
                console.log(file);
            });
        }
    });
}
function readFile(filePath) {
    fs.readFile(filePath, 'utf8', function (err, data) {
        if (err) {
            console.error('Error reading file:', err);
        }
        else {
            console.log('File content:');
            console.log(data);
        }
    });
}
function writeFile(filePath, content) {
    fs.writeFile(filePath, content, 'utf8', function (err) {
        if (err) {
            console.error('Error writing to file:', err);
        }
        else {
            console.log('Content successfully written to the file.');
        }
    });
}
function deleteFile(filePath) {
    fs.unlink(filePath, function (err) {
        if (err) {
            console.error('Error deleting file:', err);
        }
        else {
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
