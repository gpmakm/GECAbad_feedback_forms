import { NextResponse } from "next/server";
import mongoose from "mongoose";

const branches = ["CE", "ME", "EE", "ECE", "DS", "AI&ML"];
const code = ["104", "112", "103", "115", "153", "157"]
const generateId = (fName, branch) => {
  let branchcode;
  let uname = "";
  let k=fName.length; 
  switch (branch) {
    case branches[0]:
      branchcode = code[0]
      break;
    case branches[1]:
      branchcode = code[1]
      break;
    case branches[2]:
      branchcode = code[2]
      break;
    case branches[3]:
      branchcode = code[3]
      break;
    case branches[4]:
      branchcode = code[4]
      break;
    case branches[5]:
      branchcode = code[5]
      break;

    default:
      break;
  }
  uname=k>4?fName.slice(0,4):fName.slice(0,k);

  return uname+branchcode;

}

const facultySchema = new mongoose.Schema({
  username: String,
  branch: Number,
  password: String
})

const faculty = mongoose.models.faculty || mongoose.model("faculty", facultySchema)

export async function POST(request) {
  try {
    const { username, branch, password } = await request.json();


   if (mongoose.connection.readyState < 1) {
      await mongoose.connect(process.env.NEXT_PUBLIC_DB_URL);
    }

    const newFaculty = new faculty({
      username,
      branch,
      password
    });

    await newFaculty.save();
   
   
    const id=generateId(username,branch);
    return NextResponse.json(
      {
        success: true,
        message: "Faculty registered successfully!",
        userId: id
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Error registering faculty:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error registering faculty.",
        error: error.message
      },
      { status: 500 }
    );
  }
}
export default faculty;