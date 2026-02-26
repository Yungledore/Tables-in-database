var mysql = require("mysql2");
var connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "200511",
    database: 'student'
});
connection.connect((err) => {
    if (err) throw err;
    console.log("connected");
    // give the name of the table whichis existing
    var sql = "DROP TABLE student";
    connection.query(sql, function(err,result){
        if (err) throw err;
        console.log("Table Dropped DB")
    })
})
