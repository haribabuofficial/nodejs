// Understanding Streams in NodeJS

/*

WITHOUT STREAMS

fs.readFile('source-file.txt', 'utf-8', (err,data) => {
    fs.writeFile('dest-file.txt', data, () = {
        console.log('file written from source to destination')
    })
});


                read all the content at once
Source  file -------------> Read Buffer ----------> fs.readFile
                            -----------

                to write in another file


                write all the content at once
fs.writefile --------------> Write Buffer ----------> Destination file'
                            ------------


WITH STREAMS

With Stream, we can process data piece by piece instead of reading or writing the whole data at once.


                read the contenct chunk by chunk
Source file ------------> Read Stream ---------------> Read Buffer --------> fs.readStream



ADVANTAGE:

Streaming makes the data processing more efficient in terms of memory. Because there is no need to keep all the data in the memory.
In terms of performance & time also, streaming has its advantages because we can start processing the data as soon as the first chunk of data arrives.



TYPES OF STREAMS:

1)Readable Stream, 2)Writable Stream, 3)Duplex Stream, 4)Trasform Stream

1) Readable Stream:
    The readable streams are the one from where we can read or consume data chunk by chunk.

    eg: 
        Request Stream
        Read file Stream
    
    Important readable stream events:
        data & end
    
    Important readable stream methods:
        read & pipe


2) Writable Stream:
    The writable stream are the one to which we can write data chunk by chunk. It's the opposite of readable stream

    eg: 
        Response stream
        Write file strem
    
    Important readabel stream events:
        drain & finish
    
    Important readable stream methods:
        write & end


3) Duplex Stream:
    Duplex streami is simply a stream that is both readable & writable at the same time.

    eg:
        Web Sockets
        (whatsapp)


4) Transform Stream:
    Transfor streams are duplex streams which can also modify or transform data as it is read or written.

    eg:
        zlib



fs.
*/




// 20) Understanding Streams in Practice

// Without using Stream.



// Core Modules

const fs = require('fs');        // File System
const http = require('http');




// STEP1: CREATE A SERVER

const server = http.createServer();



// STEP 2: START THE SERVER

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started');
})


server.on('request', (req, res) => {
    fs.readFile('/home/cybit/Downloads/hari/files/large-file19.txt', (err,data) => {
        if(err){
            res.end('Something went wrong!')
            return;
        }
        res.end(data);
    })
})