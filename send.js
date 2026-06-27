fs = require("fs")
es = require("gquseesmodule")
config=require("./user.js")
config=config._from
var serverconfig = {
  user: config.user,
  password: config.password,
  host: 'smtp.gmail.com',
  port: 465,
  SSL: true
}

o = {}
o.to = process.argv[2]
o.text = process.argv[3]


sendmail = async function () {
  var emailit=await import("gqemail")
  _setServer = emailit._setServer
  _setServer(serverconfig)
  console.log(o)
  //console.log(emailit)
  emailit._emailit(o, function (e, r) {
    if(e)
      console.error(e)
    console.log("email sent.")
  }) 
}

sendmail()