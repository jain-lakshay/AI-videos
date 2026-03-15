import { connectToDatabase } from "@/app/models/lib/db";
import User from "@/app/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST (request:NextRequest){


    try {
      const {email,password}=  await request.json()

if(!email||!password){
    return NextResponse.json(
        {error:"email and password are required"},{
            status:400
        }
    );
}

await connectToDatabase()

const existingUser=await User.findOne({email})
if(existingUser){
    return NextResponse.json(
        {error:"user already registered"},{
            status:400
        }
    );
}

await User.create({
    email,password
})
return NextResponse.json(
    {message:"user registered succesfully"},{
        status:200
    }
);

    } 
    
    catch (error) {

        console.log("failed to registered",error)
        return NextResponse.json(
            {error:"failed to registered"},{
                status:400
            }
        );
    }
}