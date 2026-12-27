#!/usr/bin/env python3
"""Upright copy of the home showreel (Felipe, Dec 24 2026: the reel is back on phones).
Each shot is framed on its own subject; the wide phone copy only had 540 lines, soft on an upright screen.
Usage: python3 tools/reel-portrait.py images/v3/showreel-24.mp4   -> showreel-24-p.mp4 / .webm / .jpg
Redo SHOTS (start in seconds, horizontal centre 0-1) with every new reel."""
import subprocess, sys
SHOTS = [(0,0.74), (1.2,0.5), (2.2,0.38), (3.2,0.5), (4.4,0.5), (5.4,0.47), (6.6,0.38), (7.4,0.53), (7.6,0.44), (8.6,0.47), (9.8,0.62), (11,0.58), (12,0.5), (13,0.5), (14.2,0.5), (15.2,0.5), (15.96,0.22), (16.44,0.55), (17.48,0.75), (18.48,0.74), (18.6,0.5), (19.48,0.38), (20.48,0.42), (21.48,0.53), (22.12,0.6), (22.68,0.66), (23.68,0.7), (24.84,0.52), (25.84,0.47)]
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
