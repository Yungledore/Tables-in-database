var mysql = require('mysql2');
var connection = mysql.createConnection({
    host:"localhost",
    user:'root',
    password:'200511',
    database:'student'

})
connection.connect((err) =>{
    if (err) throw err;
    console.log('connected');
    var sql = "ALTER TABLE students ADD Student_Grade INT";
    connection.query(sql,function(err,result){
        if(err) throw err;
        console.log("Table Altered DB")
    })
})