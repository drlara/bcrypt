import express from 'express';
import bcrypt from 'bcrypt';
const app = express();
const saltRounds = 10;

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get('/', (req, res) => {
	 res.render("home", {"hash":"","plainPwd":""})
});

app.get('/bcrypt', (req, res) => {
	let plainPwd = req.query.pwd;
	bcrypt.hash(plainPwd, saltRounds, function(err, hash) {
	 res.render("home",{"hash":hash, "plainPwd":plainPwd});
	});
	
});

app.listen(3000, () => {
	 console.log('server started');
});