Pop3Command=require('node-pop3');
simpleParser=require('mailparser').simpleParser;
convert=require('html-to-text');

function parseEmailStream(str){
  email={}
  hay=str.split('\n')
  for(i of hay){
    content=i.toLowerCase()
    if(content.include('subject:')){
      email.subject=i;
    }else if(content.include('from:')){
      email.from=i;
    }else if(content.include('to:')){
      email.to=i;
    }
  }
}

config=JSON.parse(fs.readFileSync("cred.json"))
async function getmail(){
  var pop3 = new Pop3Command({
    user: config.user,
    password: config.password,
    host: 'pop.gmail.com',
    port: 995,
    tls: true
  });
  
  var msgNum = 0;
  //var str = await pop3.RETR(msgNum);
  // deal with mail string
  //var list = await pop3.UIDL();
  //console.dir(list);
  //console.log(str.toString())
  //var [retrInfo, retrStream] = await pop3.command('RETR', 1);
  //var streamString = await Pop3Command.stream2String(retrStream);
  //console.log(streamString); // <message details...>
  //et email = await simpleParser(str);
  //console.log(email.subject);

    // get the list of messages - this also connects and does USER/PASS as needed
    list = await pop3.UIDL();
    console.log(list);

    // execute the STAT command
    const [statInfo] = await pop3.command('STAT');
    console.log(statInfo);

    // get the raw content of the first message
    //const str = await pop3.command('RETR', 1);

    //str = await pop3.RETR(msgNum);

    // parse the email using mailparser
    //let email = await simpleParser(str);
    //console.log(email.subject);
    //console.log(email)

    //list = await pop3.TOP();
    //console.dir(list);

    [retrInfo, retrStream] = await pop3.command('RETR',msgNum);
    streamString = await Pop3Command.stream2String(retrStream);
    //console.log(streamString); // <message details...>
    listi=await Pop3Command.listify(streamString)
    console.log(listi)

    //var [retrInfo, retrStream] = await pop3.command('RETR', 1);

    //var streamString = await Pop3Command.stream2String(retrStream);
    //console.log(streamString); // <message details...>
    // end the session
    await pop3.QUIT();

  //await pop3.QUIT();
}

getmail();