const FRUITS = ["apple", "apricot", "banana"];

export class SearchService {
  search(q: string): string[] {
    return FRUITS.filter((f) => f.startsWith(q.toLowerCase()));
  }
}
