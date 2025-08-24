import { useState, useEffect } from "react";

export const useClientMathData = () => {
  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Example of a "client-side" data source, representative of convex websocket hooks
    if (typeof window === "undefined") return;

    const fetchMathData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const mathMarkdown = `# Mathematical Equation

Here's a quadratic formula:

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

Where:
- $a$, $b$, and $c$ are coefficients
- $x$ represents the solutions to the equation $ax^2 + bx + c = 0$

## Example
For the equation $2x^2 + 5x - 3 = 0$:
- $a = 2$
- $b = 5$ 
- $c = -3$

$$x = \\frac{-5 \\pm \\sqrt{25 + 24}}{4} = \\frac{-5 \\pm 7}{4}$$

Therefore: $x_1 = \\frac{1}{2}$ and $x_2 = -3$`;

      setData(mathMarkdown);
      setLoading(false);
    };

    fetchMathData();
  }, []);

  return { data, loading };
};
