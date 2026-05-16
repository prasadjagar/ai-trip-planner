"use client";

import React, { useEffect } from "react";
import Header from "./_components/Header";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";

function Provider({
  children,
}: {
  children: React.ReactNode;
}) {
  const createUser = useMutation(api.user.CreateNewUser);

  const { user } = useUser();

  useEffect(() => {
    if (user) {
      CreateNewUser();
    }
  }, [user]);

  const CreateNewUser = async () => {
    try {
      if (!user) return;

      console.log("Calling mutation...");

      const result = await createUser({
        email:
          user.primaryEmailAddress?.emailAddress ?? "",
        imageUrl: user.imageUrl ?? "",
        name: user.fullName ?? "",
      });

      console.log("User created:", result);

    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  return (
    <div>
      <Header />
      {children}
    </div>
  );
}

export default Provider;