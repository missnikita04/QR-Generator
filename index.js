 

import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';
 
// 1. Use the inquirer npm package to get user input. */

inquirer
  .prompt([
    {
        message:"Type in your URL",
        name:"URL"
    }
  ])
  .then((answers) => {
    // Use user feedback for... whatever!!
    // console.log(answers);
    const url=answers.URL;
    //to get answerr from user
      //2 
  //use the qr-img npm package to turn the user enter url to qr img

    var qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream('qr_img.png'));

    //3
// create a text file to save the user input using the native fs modelu

fs.writeFile('url.text', url, (err) => {
  if (err) throw err;
  console.log('The file has been saved!');
}); 
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });


 
 
