import type { LanguageDefinition } from "../core/types";
import { cFamily, rules, words } from "./common";

export const go: LanguageDefinition = {
  id: "go",
  name: "Go",
  extension: "go",
  rules: cFamily({
    strings: [{ pattern: /`[^`]*`?/, type: "string" }, rules.doubleQuoted, rules.singleQuoted],
    operator: /:=|<-|\.\.\.|[+\-*/%=<>!&|^~:]+/,
  }),
  keywords: words(`
    break case chan const continue default defer else fallthrough for func go goto if
    import interface map package range return select struct switch type var
  `),
  constants: words("true false nil iota"),
  types: words(`
    bool byte complex64 complex128 error float32 float64 int int8 int16 int32 int64
    rune string uint uint8 uint16 uint32 uint64 uintptr any
  `),
  builtins: words("append cap close copy delete len make new panic print println recover min max clear"),
  sample: `package main

import (
	"fmt"
	"sync"
)

type Counter struct {
	mu sync.Mutex
	n  map[string]int
}

func (c *Counter) Inc(key string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.n[key]++
}

func main() {
	c := Counter{n: make(map[string]int)}
	var wg sync.WaitGroup
	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Inc("hits")
		}()
	}
	wg.Wait()
	fmt.Println("hits:", c.n["hits"])
}`,
};
