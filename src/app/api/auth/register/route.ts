import { auth, db } from "@/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/session";
import { Resend } from "resend";
// import userRegistration from "@/components/email-templates/NewRegistration";

// const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const { user } = await req.json();

  try {
    // Check if the user already exists in Firestore
    const userRef = doc(db, "users", user.email);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return NextResponse.json(
        {
          success: false,
          errorCode: "user-exists",
          errorMessage: "User already exists",
        },
        { status: 400 }
      );
    }

    // Create the user with Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      user.email,
      user.password
    );
    const userCred = userCredential.user;
    function generateAccountNumber() {
      let timestamp = Date.now().toString().slice(-9); // Get last 9 digits of the timestamp
      return "2" + timestamp; // Prefix with "2" to make it 10 digits
    }
    // Store user details in Firestore
    await setDoc(doc(db, "users", userCred.uid), {
      createdAt: Date.now(),
      id: userCred.uid,
      role: "user",
      status: "active",
      passportUrl: "",
      balance: 0,
      accountNumber: generateAccountNumber(),
      firstName: user.firstName,
      middleName: user.middleName,
      lastName: user.lastName,
      residentialAddress: user.residentialAddress,
      city: user.city,
      state: user.state,
      zipCode: user.zipCode,
      nationality: user.nationality,
      phoneNumber: user.phoneNumber,
      email: user.email,
      dateOfBirth: user.dateOfBirth,
      gender: user.gender,
      employmentStatus: user.employmentStatus,
      accountType: user.accountType,
      currency: user.currency,
      transactionPin: user.transactionPin,
      nextOfKin: user.nextOfKin,
      nextOfKinAddress: user.nextOfKinAddress,
      relationship: user.relationship,
      nextOfKinPhone: user.nextOfKinPhone,
      nextOfKinEmail: user.nextOfKinEmail,
    });

    await createSession({ uid: userCred.uid });

    // await resend.emails.send({
    //   from: "CoinVest <info@wallstreetmatrix.com>",
    //   to: ["wisdomukpong.jnr@gmail.com"],
    //   subject: "New Registration",
    //   react: userRegistration({ userEmail: user.email }),
    // });

    return NextResponse.json(
      { success: true, userId: userCred.uid },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, errorCode: error.code, errorMessage: error.message },
      { status: 400 }
    );
  }
}
