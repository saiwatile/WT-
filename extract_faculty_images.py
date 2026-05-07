#!/usr/bin/env python3
"""
Faculty Image Extraction Script
Extracts faculty photos from PDF files and saves them with proper naming convention.

Requirements:
    pip install PyMuPDF Pillow

Usage:
    python extract_faculty_images.py <pdf_file> <department>
    
Example:
    python extract_faculty_images.py "Civil Dept.pdf" civil
    python extract_faculty_images.py "Electrical Dept.pdf" electrical
"""

import sys
import os
import fitz  # PyMuPDF
from PIL import Image
import io

def extract_images_from_pdf(pdf_path, output_dir, department):
    """
    Extract all images from a PDF file and save them to the output directory.
    
    Args:
        pdf_path: Path to the PDF file
        output_dir: Directory to save extracted images
        department: Department name (e.g., 'civil', 'electrical')
    """
    
    # Create output directory if it doesn't exist
    os.makedirs(output_dir, exist_ok=True)
    
    # Open the PDF
    pdf_document = fitz.open(pdf_path)
    
    print(f"📄 Processing PDF: {pdf_path}")
    print(f"📁 Output directory: {output_dir}")
    print(f"🏛️  Department: {department}")
    print(f"📃 Total pages: {pdf_document.page_count}\n")
    
    image_count = 0
    
    # Iterate through each page
    for page_num in range(len(pdf_document)):
        page = pdf_document[page_num]
        print(f"Processing page {page_num + 1}...")
        
        # Get images on the page
        image_list = page.get_images(full=True)
        
        # Extract each image
        for img_index, img in enumerate(image_list):
            xref = img[0]
            base_image = pdf_document.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            
            # Load image with PIL
            image = Image.open(io.BytesIO(image_bytes))
            
            # Filter out small images (likely logos or icons)
            width, height = image.size
            if width < 100 or height < 100:
                print(f"  ⏭️  Skipping small image: {width}x{height}")
                continue
            
            # Convert to RGB if necessary
            if image.mode != 'RGB':
                image = image.convert('RGB')
            
            # Resize to standard dimensions (400x500)
            # Maintain aspect ratio and crop to fit
            target_width = 400
            target_height = 500
            
            # Calculate scaling factor
            scale = max(target_width / width, target_height / height)
            new_width = int(width * scale)
            new_height = int(height * scale)
            
            # Resize image
            image = image.resize((new_width, new_height), Image.Resampling.LANCZOS)
            
            # Crop to target size (center crop)
            left = (new_width - target_width) // 2
            top = (new_height - target_height) // 2
            right = left + target_width
            bottom = top + target_height
            
            image = image.crop((left, top, right, bottom))
            
            # Save image
            image_filename = f"faculty_{page_num + 1}_{img_index + 1}.jpg"
            image_path = os.path.join(output_dir, image_filename)
            image.save(image_path, "JPEG", quality=85, optimize=True)
            
            image_count += 1
            print(f"  ✅ Saved: {image_filename} ({target_width}x{target_height})")
    
    pdf_document.close()
    
    print(f"\n✨ Extraction complete!")
    print(f"📊 Total images extracted: {image_count}")
    print(f"\n📝 Next steps:")
    print(f"   1. Review extracted images in: {output_dir}")
    print(f"   2. Rename images according to faculty names:")
    print(f"      Example: faculty_1_1.jpg → firstname-lastname.jpg")
    print(f"   3. Delete any non-faculty images (logos, backgrounds, etc.)")
    print(f"   4. Verify all images are properly cropped and sized")

def main():
    if len(sys.argv) < 3:
        print("Usage: python extract_faculty_images.py <pdf_file> <department>")
        print("\nExample:")
        print('  python extract_faculty_images.py "Civil Dept.pdf" civil')
        print('  python extract_faculty_images.py "Electrical Dept.pdf" electrical')
        sys.exit(1)
    
    pdf_path = sys.argv[1]
    department = sys.argv[2].lower()
    
    if not os.path.exists(pdf_path):
        print(f"❌ Error: PDF file not found: {pdf_path}")
        sys.exit(1)
    
    output_dir = f"assets/faculty/{department}"
    
    try:
        extract_images_from_pdf(pdf_path, output_dir, department)
    except Exception as e:
        print(f"\n❌ Error during extraction: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)

if __name__ == "__main__":
    main()
