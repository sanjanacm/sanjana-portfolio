import python from "devicon/icons/python/python-original.svg?raw";
import django from "devicon/icons/django/django-plain.svg?raw";
import html from "devicon/icons/html5/html5-original.svg?raw";
import css from "devicon/icons/css3/css3-original.svg?raw";
import js from "devicon/icons/javascript/javascript-original.svg?raw";
import bootstrap from "devicon/icons/bootstrap/bootstrap-original.svg?raw";
import sqlite from "devicon/icons/sqlite/sqlite-original.svg?raw";
import mysql from "devicon/icons/mysql/mysql-original.svg?raw";
import aws from "devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg?raw";
import git from "devicon/icons/git/git-original.svg?raw";
import github from "devicon/icons/github/github-original.svg?raw";

const src=svg=>"data:image/svg+xml,"+encodeURIComponent(svg);

export default {Python:src(python),Django:src(django),HTML5:src(html),CSS3:src(css),JavaScript:src(js),Bootstrap:src(bootstrap),SQLite:src(sqlite),MySQL:src(mysql),"AWS S3":src(aws),Git:src(git),GitHub:src(github)};
