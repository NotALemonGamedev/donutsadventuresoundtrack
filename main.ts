namespace Audio {
    //%jres
    export const GrassyHills1 = hex``
    //%jres
    export const GrassyHills2 = hex``
    //%jres
    export const DrearySkies1 = hex``
    //%jres
    export const DrearySkies2 = hex``
}

//%shim=AudioContextManager::playBufferAsync
function PlaySong(a:Buffer){}

/*control.runInParallel(function() {
    while (true) {
        PlaySong(Audio.DrearySkies1.slice(8))
        pause(35900)
        PlaySong(Audio.DrearySkies2.slice(8))
        pause(35900)
    }
})
/**/