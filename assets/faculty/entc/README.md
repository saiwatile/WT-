# Electronics & Telecommunication Engineering Faculty Images

## Image Requirements

All faculty images should be:
- **Format**: JPG or PNG
- **Dimensions**: 400x500 pixels (recommended)
- **Aspect Ratio**: 4:5 (portrait)
- **File Size**: Under 200KB for optimal web performance
- **Background**: Professional, preferably solid or minimal

## Naming Convention

Images must follow this exact naming pattern:
```
firstname-lastname.jpg
```

Examples:
- `ajay-nanure.jpg` (Prof. Ajay D. Nanure)
- `supriya-dudhe.jpg` (Prof. Supriya Sanjay Dudhe)
- `shivaji-rathod.jpg` (Dr. Shivaji R. Rathod)

## Required Images

1. `ajay-nanure.jpg` - Prof. Ajay D. Nanure
2. `supriya-dudhe.jpg` - Prof. Supriya Sanjay Dudhe
3. `manju-mohale.jpg` - Prof. Manju V. Mohale
4. `shrikant-kale.jpg` - Prof. Shrikant D. Kale
5. `prachi-patil.jpg` - Prof. Prachi R. Patil
6. `akash-dudhe.jpg` - Prof. Akash R. Dudhe
7. `dhanashree-pohare.jpg` - Prof. Dhanashree B. Pohare
8. `vinod-thakare.jpg` - Prof. Vinod R. Thakare
9. `shivaji-rathod.jpg` - Dr. Shivaji R. Rathod

## Image Extraction from PDF

To extract images from the Electronics & Telecommunication faculty PDF:

### Method 1: Using Preview (macOS)
1. Open the PDF in Preview
2. Select each faculty photo
3. Copy (Cmd+C) and paste into a new image file
4. Crop to remove text and whitespace
5. Resize to 400x500 pixels
6. Save with the correct filename

### Method 2: Using Adobe Acrobat
1. Open PDF in Adobe Acrobat
2. Tools → Export PDF → Image → JPEG
3. Extract all images
4. Crop and resize each image
5. Rename according to the naming convention

### Method 3: Using Python (Automated)
```python
# Install required packages
pip install PyMuPDF Pillow

# Run extraction script
python extract_faculty_images.py "Electronics Dept.pdf" entc
```

## Fallback Handling

If an image is missing, the website will display a default faculty icon:
```html
<img src="assets/faculty/entc/firstname-lastname.jpg" 
     onerror="this.src='assets/default-faculty.jpg'" 
     alt="Faculty Name">
```

## Image Optimization

After adding images, optimize them:
```bash
# Using ImageMagick
mogrify -resize 400x500^ -gravity center -extent 400x500 -quality 85 *.jpg

# Using online tools
- TinyPNG (https://tinypng.com/)
- Squoosh (https://squoosh.app/)
```

## Status

- [ ] Extract images from PDF
- [ ] Crop and resize images
- [ ] Rename according to convention
- [ ] Optimize file sizes
- [ ] Test on website
- [ ] Verify fallback handling

## Notes

- All 9 faculty members have photos in the PDF
- Images are professional office photos with consistent backgrounds
- Some faculty have Ph.D. degrees or are pursuing Ph.D.
- Experience ranges from 1 to 18 years
- Specializations include VLSI Design, Wireless Communication, Digital Electronics, Signal Processing, and more
