import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';

inquirer
    .prompt([
    /* Pass your questions in here */
    { name: 'URL', message: 'Enter the URL to generate QR code:' },
    ])
    .then((answers) => {
        // Use user feedback for... whatever!!
        console.log(`Generating QR code for: ${answers.URL}`);

        // var qr = require('qr-image');
        var qr_svg = qr.image(answers.URL, { type: 'png' });
        qr_svg.pipe(fs.createWriteStream('qr_code.png'));

        fs.writeFile('qr_code.txt', answers.URL, (err) => {
            if (err) {
                console.error('Error writing to file:', err);
            } else {
                console.log('QR code URL saved to qr_code.txt');
            }
        });
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
            console.log(error.isTtyError)
        } else {
            // Something else went wrong
            console.log('An error occurred:', error);
        }
    }
);