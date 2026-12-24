namespace Audio {
    //%jres
    export const GrassyHills = hex``
    //%jres
    export const DrearySkies = hex``
    //%jres
    export const FreezingWinds = hex``
}

//%shim=AudioContextManager::playBufferAsync
function PlaySong(a:Buffer){}

/*control.runInParallel(function() {
    while (true) {
        PlaySong(Audio.FreezingWinds.slice(8))
        pause(54000)
    }
})
/**/