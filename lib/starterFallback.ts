import type { LanguageKey } from '@/types/problem';

export const FALLBACK_STARTER: Record<LanguageKey, string> = {
  c: `#include <stdio.h>

int main() {
    // Write your code here
    return 0;
}`,
  cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // Write your code here
    return 0;
}`,
  java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Write your code here
    }
}`,
  python: `# Write your code here`,
};

/** Returns problem starter code for the given language, or a generic fallback. */
export function getStarterCode(
  starter: Partial<Record<LanguageKey, string>>,
  language: LanguageKey
): string {
  const code = starter[language];
  return code && code.length > 0 ? code : FALLBACK_STARTER[language];
}
