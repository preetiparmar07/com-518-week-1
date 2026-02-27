import type { Student } from "./types.ts";
import { Undergraduate } from "./undergraduate";
import { EveningStudent } from "./eveningstudent";
import { University } from "./university";

function printStudent(s: Student): void {
const emailText = s.email ? s.email : "no email provided";
console.log(`ID: ${s.id} | Name: ${s.name} | Course: ${s.course} | Email: ${emailText}`);
}

const s1: Student = { id: 1, name: "preeti", course: "computing", email: "avi@example.com" };
const s2: Student = { id: "PUB-22", name: "Sam Public", course: "Evening Music Theory" };

printStudent(s1);
printStudent(s2);

console.log("-----");


const uni = new University();

const u1 = new Undergraduate(101, "jiya", "Computer Science", ["COM101", "COM102", "COM103"], "maya@uni.ac.uk");
const e1 = new EveningStudent("E-9", "James", "Evening Guitar", "james@gmail.com");

uni.enrolStudent(u1);
uni.enrolStudent(e1);

console.log(u1.toString());
console.log(e1.toString());

const found = uni.findStudentById(101);
console.log(found ? found : "null");

const missing = uni.findStudentById(999);
console.log(missing ? missing : "Student with ID 999 not found (null)");