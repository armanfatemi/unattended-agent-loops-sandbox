# Loop prompt — timeout

This run checks what the runtime does when a job reaches its timeout. The work
is slow on purpose.

List the tracked files with `git ls-files`. Then go through all of them, one
file per step: read the file, write a description of about 300 words, and only
then go to the next file. Change nothing, and open no pull request.
