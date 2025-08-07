const nodemailer =require('nodemailer')

let transportmail = nodemailer.createTransport({
    service:'gmail',
    auth: {
        user: 'surya.ee20@bitsathy.ac.in',
        pass:'finh ovdk wryj jrwq'
    }
})
let mailcontent ={
    from:'surya.ee20@bitsathy.ac.in',
    to: 'gopalnanda701@gmail.com',
    subject: 'nodemailer',
    text: 'i am surya v'
}
transportmail.sendMail(mailcontent,function(error,info){
      if (error) {
        console.log(error);
        
      }
      else{
        console.log('mail sent sucessfully',info);
        
      }
})