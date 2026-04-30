import * as React from 'react'
import ReactPlayer from 'react-player/lazy'

const ReactVideo = React.forwardRef(({ video, poster, enableAutoFullscreen = true, onExitFullscreen, ...props }, ref) => {
  const containerRef = React.useRef(null)
  const playerRef = React.useRef(null)
  const inFullscreenRef = React.useRef(false)

  React.useImperativeHandle(ref, () => ({
    requestFullscreen: () => containerRef.current?.requestFullscreen?.(),
    exitFullscreen: () => document.exitFullscreen?.()
  }))

  const handlePlay = () => {
    // При воспроизведении просим fullscreen если это включено
    if (enableAutoFullscreen && containerRef.current && !inFullscreenRef.current) {
      inFullscreenRef.current = true
      containerRef.current.requestFullscreen?.().catch(err => {
        console.log(`Ошибка входа в fullscreen: ${err.message}`)
        inFullscreenRef.current = false
      })
    }
  }

  React.useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = document.fullscreenElement === containerRef.current
      
      // Если вышли из fullscreen
      if (!isCurrentlyFullscreen && inFullscreenRef.current) {
        inFullscreenRef.current = false
        // Вызываем callback при выходе из fullscreen
        onExitFullscreen?.()
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
    document.addEventListener('mozfullscreenchange', handleFullscreenChange)
    document.addEventListener('MSFullscreenChange', handleFullscreenChange)
    
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange)
    }
  }, [onExitFullscreen])

  return (
    <div ref={containerRef} style={{ width: props.width, height: props.height }}>
      <ReactPlayer 
        ref={playerRef}
        {...props}
        config={{ file: { attributes: { poster: poster } } }}
        url={video}
        loop={props.loop || false}
        muted={props.muted || false}
        onPlay={handlePlay}
        width="100%"
        height="100%"
      />
    </div>
  )
})

ReactVideo.displayName = 'ReactVideo'
export default ReactVideo
