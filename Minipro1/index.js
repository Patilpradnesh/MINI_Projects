const express = require("express");
const { findSourceMap } = require("module");
const app = express();
const path = require("path");
const fs = require("fs");

// parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// we can use ejs for dynamic stuff
app.use(express.static(path.join(__dirname, "public")));
app.set("view engin", "ejs");

app.get("/", (req, res) => {
  fs.readdir("./file", function (err, file) {
    res.render("index.ejs", { file: file });
  });
});

app.post("/create", function (req, res) {
  fs.writeFile(`./file/${req.body.Title.split(" ").join("")}.txt`,
    req.body.TextArea,
    (err) => {
      console.log("some error occures");
    }
  );
  res.redirect("/");
});


app.get('/file/:filename',function(req,res){
    fs.readFile(`./file/${req.params.filename}`,"utf-8",function(err,filedata){
      res.render("show.ejs" ,{filename:req.params.filename,filedata:filedata});  
    });

})

app.get('/edit/:filename',function(req,res){
  res.render('edit.ejs',{filename:req.params.filename});
})

app.post('/edit',function(req,res){
  fs.rename(`./file/${req.body.Previous}`,`./file/${req.body.NewName}`,function(err){
    res.redirect('/');
  })
})

// app.get('/dashBored',(req,res)=>{
//     res.render("index.ejs");
// });

// app.get('/profile/:username',(req,res)=>{
//     req.params.username
//     res.send(`welcome , ${req.params.username}`)
// })
// app.get('/author/:username/:age',(req,res)=>{
//     res.send(`welcome ${req.params.username}, I think your age is ${req.params.age}`);

// })

app.listen(3000, () => {
  console.log("port is working ");
});
