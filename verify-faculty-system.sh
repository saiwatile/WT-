#!/bin/bash

echo "========================================"
echo "FACULTY SYSTEM VERIFICATION"
echo "========================================"
echo ""

# Check if server is running
echo "1. Checking if development server is running..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:5500 | grep -q "200"; then
    echo "   ✅ Server is running on http://localhost:5500"
else
    echo "   ❌ Server is NOT running"
    echo "   Run: python3 -m http.server 5500"
    exit 1
fi
echo ""

# Check if faculty.json exists and is valid
echo "2. Checking faculty.json..."
if [ -f "data/faculty.json" ]; then
    echo "   ✅ File exists"
    if python3 -m json.tool data/faculty.json > /dev/null 2>&1; then
        echo "   ✅ JSON is valid"
        FACULTY_COUNT=$(python3 -c "import json; print(len(json.load(open('data/faculty.json'))['faculty']))")
        echo "   ✅ Total faculty: $FACULTY_COUNT"
    else
        echo "   ❌ JSON is INVALID"
        exit 1
    fi
else
    echo "   ❌ File does NOT exist"
    exit 1
fi
echo ""

# Check if academics.html exists
echo "3. Checking academics.html..."
if [ -f "academics.html" ]; then
    echo "   ✅ File exists"
    if grep -q "faculty-grid" academics.html; then
        echo "   ✅ Contains faculty-grid element"
    else
        echo "   ❌ Missing faculty-grid element"
    fi
    if grep -q "FacultyManager.init()" academics.html; then
        echo "   ✅ FacultyManager is initialized"
    else
        echo "   ❌ FacultyManager NOT initialized"
    fi
else
    echo "   ❌ File does NOT exist"
    exit 1
fi
echo ""

# Check if professional.js exists
echo "4. Checking professional.js..."
if [ -f "js/professional.js" ]; then
    echo "   ✅ File exists"
    if grep -q "FacultyManager" js/professional.js; then
        echo "   ✅ Contains FacultyManager module"
    else
        echo "   ❌ Missing FacultyManager module"
    fi
else
    echo "   ❌ File does NOT exist"
    exit 1
fi
echo ""

# Check faculty image directories
echo "5. Checking faculty image directories..."
for dept in computer electrical civil entc; do
    if [ -d "assets/faculty/$dept" ]; then
        echo "   ✅ assets/faculty/$dept/ exists"
    else
        echo "   ❌ assets/faculty/$dept/ does NOT exist"
    fi
done
echo ""

# Check if pages are accessible
echo "6. Checking page accessibility..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:5500/academics.html | grep -q "200"; then
    echo "   ✅ academics.html is accessible"
else
    echo "   ❌ academics.html is NOT accessible"
fi

if curl -s -o /dev/null -w "%{http_code}" http://localhost:5500/data/faculty.json | grep -q "200"; then
    echo "   ✅ faculty.json is accessible via HTTP"
else
    echo "   ❌ faculty.json is NOT accessible via HTTP"
fi
echo ""

echo "========================================"
echo "VERIFICATION COMPLETE"
echo "========================================"
echo ""
echo "To view the faculty system:"
echo "Open: http://localhost:5500/academics.html"
echo ""
echo "To debug in browser:"
echo "1. Open Developer Tools (F12)"
echo "2. Go to Console tab"
echo "3. Look for '🔷 FacultyManager:' messages"
echo ""
