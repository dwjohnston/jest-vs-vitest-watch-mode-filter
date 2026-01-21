Reproduction for this issue: https://github.com/vitest-dev/vitest/issues/9496


Instructions: 


In each project run 

```
npm i
npm test
```

Observe that three test suites run: 
2 passes
1 fails
1 has an error

press `p` to enter filter mode, and then type 'passing'

Observe that in Vitest the failing test is still run. 

Observe that in Jest only the matching test is run. 
