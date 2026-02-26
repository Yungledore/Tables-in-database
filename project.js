var mysql = require("mysql2")
var connection = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password:'200511',
    database: 'faris'
});
connection.connect((err) => {
    console.log("connected")
    // Insert records into a table which is already created in your database
    var sql = "INSERT INTO project1(Age, Name, Fav_Food, Fav_Subject)VALUES(14, 'Faris', 'Nasi Pakapau', 'Math')";
    connection.query(sql,function(err,result){
        if(err) throw err;
        console.log("inserted");
    })
})