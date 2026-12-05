class Student {
  #name;
  #grades;
  #attendance;

  constructor(name, g1, g2, g3, attendance) {
    this.name = name;
    this.#grades = [0, 0, 0];
    this.setGrade(0, g1);
    this.setGrade(1, g2);
    this.setGrade(2, g3);
    this.attendance = attendance;
  }

  get name() { return this.#name; }
  set name(value) {
    if (!value || value.trim() === "") {
      throw new Error("اسم الطالب مطلوب");
    }
    this.#name = value.trim();
  }

  setGrade(index, value) {
    if (value === "" || value === null || isNaN(value)) {
      throw new Error("الدرجة لا يمكن أن تكون فارغة");
    }
    if (value < 0 || value > 100) {
      throw new Error("الدرجة يجب أن تكون بين 0 و 100");
    }
    this.#grades[index] = Number(value);
  }

  get attendance() { return this.#attendance; }
  set attendance(value) {
    if (value === "" || value === null || isNaN(value)) {
      throw new Error("نسبة الحضور لا يمكن أن تكون فارغة");
    }
    if (value < 0 || value > 100) {
      throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
    }
    this.#attendance = Number(value);
  }

  get average() {
    return (this.#grades[0] + this.#grades[1] + this.#grades[2]) / 3;
  }
}

const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

addBtn.onclick = function () {
  try {
    errorBox.innerHTML = "";
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );
    studentsList.push(student);
    studentsBox.innerHTML += `<div>${student.name}</div>`;
    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.innerHTML = error.message;
  }
};

mercyBtn.onclick = function () {
  const struggling = studentsList.filter(s => s.average >= 40 && s.average <= 49);
  const newAverages = struggling.map(s => s.average + 5);
  const total = newAverages.reduce((sum, avg) => sum + avg, 0);
  const overall = struggling.length > 0 ? total / struggling.length : 0;
  const names = struggling.map(s => s.name).join("، ");

  reportBox.innerHTML = `
    <p>عدد الطلاب المتعثرين: ${struggling.length}</p>
    <p>الأسماء: ${names || "لا يوجد"}</p>
    <p>المتوسط العام بعد الرأفة: ${overall.toFixed(2)}</p>
  `;
};
