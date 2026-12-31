#!/usr/bin/env python3
"""Upright copy of the home showreel (Felipe, Dec 24 2026: the reel is back on phones).
Each shot is framed on its own subject; the wide phone copy only had 540 lines, soft on an upright screen.
Usage: python3 tools/reel-portrait.py images/v3/showreel-27.mp4   -> showreel-27-p.mp4 / .webm / .jpg
Redo SHOTS (start in seconds, horizontal centre 0-1) with every new reel."""
import subprocess, sys
SHOTS = [(0,0.74), (1.52,0.38), (3.0,0.5), (4.52,0.5), (6.0,0.57), (7.48,0.5), (9.0,0.44), (10.48,0.38), (12.0,0.5), (13.48,0.5), (15.0,0.62), (16.48,0.47), (18.0,0.58), (19.48,0.5), (21.0,0.38), (22.48,0.55), (24.0,0.47), (25.48,0.5), (27.0,0.7), (28.48,0.42), (30.0,0.52), (31.48,0.53), (33.0,0.74), (34.48,0.22), (36.0,0.6), (37.48,0.66), (39.0,0.75)]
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
