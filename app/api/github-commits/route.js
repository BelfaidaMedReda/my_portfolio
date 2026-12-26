import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const githubToken = process.env.GITHUB_TOKEN;
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (githubToken) {
    headers.Authorization = `Bearer ${githubToken}`;
  }

  const response = await fetch(
    "https://api.github.com/search/commits?q=author%3ABelfaidaMedReda&per_page=1",
    {
      headers,
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    return NextResponse.json(
      { error: "Unable to fetch GitHub commits" },
      { status: response.status }
    );
  }

  const data = await response.json();

  return NextResponse.json({
    totalCommits: data.total_count ?? 0,
  });
}
