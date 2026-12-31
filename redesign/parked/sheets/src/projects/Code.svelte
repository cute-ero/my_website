<script lang="ts">
  import { colorWords } from './code';

  let { code }: { code: string } = $props();
</script>

<pre><code
    >{#each code.split('\n') as line, index (index)}{#each colorWords(line) as word, at (at)}<span class={word.kind}
          >{word.text}</span
        >{/each}{'\n'}{/each}</code
  ></pre>

<style>
  pre {
    position: absolute;
    top: 30%;
    left: 8%;
    color: var(--white);
    font-family: 'Overpass Mono Variable', monospace;
    font-size: 2.02cqw;
    line-height: 1.62;
  }

  .key {
    color: var(--gold);
  }

  .text {
    color: #a9a9b0;
  }
</style>
