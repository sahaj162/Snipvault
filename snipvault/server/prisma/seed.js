import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.snippet.count();
  if (existing > 0) {
    console.log("Database already has snippets — skipping seed.");
    return;
  }

  const utilities = await prisma.collection.create({
    data: { name: "Utilities", description: "Small reusable helper functions." },
  });
  const algorithms = await prisma.collection.create({
    data: { name: "Algorithms", description: "Classic algorithm implementations." },
  });

  await prisma.snippet.create({
    data: {
      title: "Debounce function",
      description: "Delays invoking a function until after a wait period of inactivity.",
      code: `function debounce(fn, wait = 300) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), wait);
  };
}`,
      language: "javascript",
      tags: ["utility", "performance"],
      starred: true,
      collectionId: utilities.id,
    },
  });

  await prisma.snippet.create({
    data: {
      title: "Binary search",
      description: "Iterative binary search over a sorted list.",
      code: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      language: "python",
      tags: ["algorithm", "search"],
      starred: false,
      collectionId: algorithms.id,
    },
  });

  await prisma.snippet.create({
    data: {
      title: "HTTP GET with timeout",
      description: "A minimal HTTP GET helper with a context timeout.",
      code: `func getWithTimeout(url string, timeout time.Duration) ([]byte, error) {
\tctx, cancel := context.WithTimeout(context.Background(), timeout)
\tdefer cancel()

\treq, err := http.NewRequestWithContext(ctx, "GET", url, nil)
\tif err != nil {
\t\treturn nil, err
\t}

\tresp, err := http.DefaultClient.Do(req)
\tif err != nil {
\t\treturn nil, err
\t}
\tdefer resp.Body.Close()

\treturn io.ReadAll(resp.Body)
}`,
      language: "go",
      tags: ["http", "networking"],
      starred: false,
      collectionId: utilities.id,
    },
  });

  console.log("Seeded 2 collections and 3 snippets.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
