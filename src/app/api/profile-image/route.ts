import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const url = new URL(req.url);
  const fullPath = url.searchParams.get("path");

  if (!fullPath) {
    return NextResponse.json({ error: "Image path required" }, { status: 400 });
  }

  try {
    console.log("Original path:", fullPath);

    // Parse the URL to extract the correct path
    const parsedUrl = new URL(fullPath);

    // Check if we're dealing with a URL from the 'public' path
    const pathParts = parsedUrl.pathname.split("/");

    // Log all path parts for debugging
    console.log("URL path parts:", pathParts);

    // Find the bucket name in the path
    const bucketNameIndex = pathParts.findIndex(
      (part) => part === "profileimage"
    );

    // Extract everything after the bucket name as the file path
    let relativePath;
    if (bucketNameIndex !== -1 && bucketNameIndex + 1 < pathParts.length) {
      relativePath = pathParts.slice(bucketNameIndex + 1).join("/");
      console.log("Relative path:", relativePath);
    } else {
      throw new Error("Could not determine file path from URL");
    }

    // Check if there's a query string in the original URL and remove it from relativePath
    if (relativePath.includes("?")) {
      relativePath = relativePath.split("?")[0];
      console.log("Cleaned relative path:", relativePath);
    }

    // Generate signed URL
    const { data, error } = await supabase.storage
      .from("profileimage")
      .createSignedUrl(relativePath, 3600);

    if (error) {
      console.error("Supabase signed URL error:", error);
      return NextResponse.json(
        { error: "Error generating signed URL" },
        { status: 500 }
      );
    }

    console.log("Signed URL:", data.signedUrl);

    // Return the signed URL
    return NextResponse.json({ url: data.signedUrl });
  } catch (error) {
    console.error("Profile image error:", error);
    return NextResponse.json(
      { error: "Server error processing image request" },
      { status: 500 }
    );
  }
}
