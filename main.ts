namespace Audio {
    //%jres
    export const GrassyHills = hex``
    //%jres
    export const DrearySkies = hex``
    //%jres
    export const FreezingWinds = hex``
    //%jres
    export const ScorchedSands = hex``
    //%jres
    export const TorchedMountains = hex``
}

//%shim=AudioContextManager::playBufferAsync
function PlaySong(a:Buffer){}

/*control.runInParallel(function() {
    while (true) {
        PlaySong(Audio.TorchedMountains.slice(8))
        pause(64000)
    }
})
/**/