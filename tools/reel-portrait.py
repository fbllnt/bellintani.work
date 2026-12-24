#!/usr/bin/env python3
"""Upright copy of the home showreel (Felipe, Dec 24 2026: the reel is back on phones).
Each shot is framed on its own subject; the wide phone copy only had 540 lines, soft on an upright screen.
Usage: python3 tools/reel-portrait.py images/v3/showreel-23.mp4   -> showreel-23-p.mp4 / .webm / .jpg
Redo SHOTS (start in seconds, horizontal centre 0-1) with every new reel."""
import subprocess, sys
SHOTS = [(0,.74),(1.2,.5),(2.2,.38),(3.2,.5),(4.4,.5),(5.4,.47),(6.6,.38),(7.4,.53),(7.6,.44),(8.6,.47),(9.8,.58),
         (10.8,.5),(11.8,.5),(13.0,.5),(14.0,.5),(14.76,.22),(15.24,.55),(16.28,.75),(17.28,.74),(17.4,.5),(18.28,.38),
         (19.28,.42),(20.28,.53),(20.92,.6),(21.48,.66),(22.48,.7),(23.64,.52),(24.64,.47)]
W, H, SW = 640, 1080, 1920
src = sys.argv[1]; out = src.rsplit(".", 1)[0] + "-p"
x = lambda c: round(max(0, min(SW - W, c * SW - W / 2)) / 2) * 2
expr = str(x(SHOTS[-1][1]))
for (s, c), (n, _) in reversed(list(zip(SHOTS, SHOTS[1:]))):
    expr = f"if(lt(t,{n - .02:.2f}),{x(c)},{expr})"
crop = ["-vf", f"crop={W}:{H}:x='{expr}':y=0", "-an"]
jobs = [["ffmpeg","-v","error","-y","-i",src,*crop,"-c:v","libx264","-preset","slow","-crf","25","-pix_fmt","yuv420p","-movflags","+faststart",out+".mp4"],
        ["ffmpeg","-v","error","-y","-i",src,*crop,"-c:v","libvpx-vp9","-b:v","0","-crf","37","-row-mt","1","-cpu-used","3",out+".webm"],
        ["ffmpeg","-v","error","-y","-i",src,*crop,"-frames:v","1","-q:v","4",out+".jpg"]]
for p in [subprocess.Popen(j) for j in jobs]:
    if p.wait(): sys.exit("ffmpeg failed")
