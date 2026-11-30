// app/api/google-reviews/route.ts
import { NextResponse } from "next/server";

type PlaceReview = {
  authorAttribution?: { displayName?: string; photoUri?: string };
  rating?: number;
  originalText?: { text?: string };
  text?: { text?: string };
};

type PlaceResponse = {
  displayName?: { text?: string };
  userRatingCount?: number;
  reviews?: PlaceReview[];
  error?: { message?: string };
};

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json(
      { error: "Missing API key or Place ID in .env" },
      { status: 500 }
    );
  }

  try {
    const url = `https://places.googleapis.com/v1/places/${placeId}`;

    const res = await fetch(url, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        // Request rating stats alongside reviews
        "X-Goog-FieldMask": "reviews,rating,userRatingCount,displayName",
        // Force English language response
        "X-Goog-LanguageCode": "en",
      },
    });

    const data: PlaceResponse = await res.json();

    if (!res.ok) {
      console.error("Google Places API Error:", data);
      return NextResponse.json(
        { error: data.error?.message || "Google API Error" },
        { status: res.status }
      );
    }

    // Log response in terminal for debugging
    console.log("Google Place Name:", data.displayName?.text);
    console.log("Total Rating Count:", data.userRatingCount);
    console.log("Reviews Fetched:", data.reviews?.length || 0);

    const formattedReviews = (data.reviews || []).map((rev) => ({
      author_name: rev.authorAttribution?.displayName || "Google Reviewer",
      profile_photo_url: rev.authorAttribution?.photoUri || "",
      rating: rev.rating || 5,
      text: rev.originalText?.text || rev.text?.text || "",
    }));

    return NextResponse.json(formattedReviews);
  } catch (error) {
    console.error("Fetch Exception:", error);
    return NextResponse.json(
      { error: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}
