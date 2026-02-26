var mysql = require("mysql2")
var connection = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password:'200511',
    database: 'student'
});
connection.connect((err) => {
    console.log("connected")
    // Insert records into a table which is already created in your database
    var sql = "INSERT INTO students(Student_ID, Student_FirstName, Student_LastName, Student_City, Student_Grade)VALUES(1, 'Riya', 'Kumar', 'Bangalore', '5')";
    connection.query(sql,function(err,result){
        if(err) throw err;
        console.log("Data Inserted in DB");
    })
})