const Imap = require('imap');
const {simpleParser} = require('mailparser');
fs=require("fs")

//cred.json
//{
//    "user":"username",
//    "password":"password"
//}

config=JSON.parse(fs.readFileSync("cred.json"))
const imapConfig = {
  user: config.user,
  password: config.password,
  host: 'imap.gmail.com',
  port: 993,
  tls: true,
  tlsOptions: {
    rejectUnauthorized: false
  }
};

// will fetch last 1 week's email by default
const today = new Date();
const oneWeekAgo = new Date(today);
days=process.argv[2]||7
oneWeekAgo.setDate(today.getDate() - days); 
console.log("Messages from last "+days+" days")

const getEmails = () => {
    try {
      const imap = new Imap(imapConfig);
      imap.once('ready', () => {
        imap.openBox('INBOX', false, () => {
          imap.search(['ALL', ['SINCE', oneWeekAgo]], (err, results) => {
            const f = imap.fetch(results, {bodies: ''});
            f.on('message', msg => {
              msg.on('body', stream => {
                simpleParser(stream, async (err, parsed) => {
                  try{
                  const {from, subject, textAsHtml, text} = parsed;
                  //console.log(parsed);
                  /* Make API call to save the data
                     Save the retrieved data into a database.
                     E.t.c
                  */
                  //console.log(JSON.stringify(from))
                  console.log("["+from.value[0].address+"] "+subject+" -> "+text.slice(0, 128).replace(/\n/g, ''))
                  }catch(e){}
                });
              });
              //msg.once('attributes', attrs => {
                //const {uid} = attrs;
                //imap.addFlags(uid, ['\\Seen'], () => {
                  // Mark the email as read after reading it
                  //console.log('Marked as read!');
                //});
              //});
            });
            f.once('error', ex => {
              return Promise.reject(ex);
            });
            f.once('end', () => {
              //console.log('Done fetching all messages!');
              imap.end();
            });
          });
        });
      });
  
      imap.once('error', err => {
        console.log(err);
      });
  
      imap.once('end', () => {
        //console.log('Connection ended');
      });
  
      imap.connect();
    } catch (ex) {
      console.log('an error occurred');
    }
  };
  
  getEmails();