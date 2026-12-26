const fs=require('fs');
let s=fs.readFileSync('index.html','utf8');
s=s.replace('<li><a href="#contact">Contact</a></li>','<li><a href="#contact">Contact</a></li><li><a href="assets/resume.pdf" target="_blank" rel="noopener">Resume</a></li>');
s=s.replace('<a href="mailto:oluwadammilaresulemana190@gmail.com">Email</a>','<a href="mailto:oluwadammilaresulemana190@gmail.com">Email</a><a href="assets/resume.pdf" target="_blank" rel="noopener">Download CV</a>');
fs.writeFileSync('index.html',s);
console.log('done');
