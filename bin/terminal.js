function write(text) {
    process.stdout.write(text);
}

write('Hello Terminal\t');
write('Hello Terminal\n');

//text colour (foreground colour)
write('\x1B[31m');
write('Hello Terminal\n');
write('\x1B[32m');
write('Hello Terminal\n');
write('\x1B[33m');
write('Hello Terminal\n');
write('\x1B[34m');
write('Hello Terminal\n');
write('\x1B[35m');
write('Hello Terminal\n');
write('\x1B[36m');
write('Hello Terminal\n');
write('\x1B[37m');
write('Hello Terminal\n');
write('\x1B[30m');
write('Hello Terminal\n');

//background colour
write('\x1B[41m');
write('Hello Terminal\n');
write('\x1B[42m');
write('Hello Terminal\n');
write('\x1B[43m');
write('Hello Terminal\n');
write('\x1B[44m');
write('Hello Terminal\n');
write('\x1B[45m');
write('Hello Terminal\n');
write('\x1B[46m');
write('Hello Terminal\n');
write('\x1B[47m');
write('Hello Terminal\n');
write('\x1B[40m');
write('Hello Terminal\n');
write('\x1B[0m');
write('\n');

//dim/briught text colour
write('\x1B[91m');
write('Hello Terminal\n');
write('\x1B[92m');
write('Hello Terminal\n');
write('\x1B[93m');
write('Hello Terminal\n');
write('\x1B[94m');
write('Hello Terminal\n');
write('\x1B[95m');
write('Hello Terminal\n');
write('\x1B[96m');
write('Hello Terminal\n');
write('\x1B[97m');
write('Hello Terminal\n');
write('\x1B[90m');
write('Hello Terminal\n');

write('\x1B[101m');
write('Hello Terminal\n');
write('\x1B[102m');
write('Hello Terminal\n');
write('\x1B[103m');
write('Hello Terminal\n');
write('\x1B[104m');
write('Hello Terminal\n');
write('\x1B[105m');
write('Hello Terminal\n');
write('\x1B[106m');
write('Hello Terminal\n');
write('\x1B[107m');
write('Hello Terminal\n');
write('\x1B[100m');
write('Hello Terminal\n');
write('\x1B[0m');
write('\n');

for(let i = 0; i<256; i++){
    write(`\x1B[48;5;${i}m]`);
    write(' ');
}