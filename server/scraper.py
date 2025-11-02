import requests
import re
from bs4 import BeautifulSoup
import json
import sys

def scrape_contacts(url):
    try:
        # Fetch the webpage content
        response = requests.get(url, timeout=10)
        response.raise_for_status()  # Raise error for bad status codes
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Extract all text from the page
        text = soup.get_text()
        
        # Regex for emails
        emails = re.findall(r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}', text)
        
        # Regex for phone numbers (general pattern, may need adjustment for specific formats)
        phones = re.findall(r'\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text)
        
        # Remove duplicates
        emails = list(set(emails))
        phones = list(set(phones))
        
        return {
            'emails': emails,
            'phones': phones
        }
    except Exception as e:
        return {'error': str(e)}

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({'error': 'No URL provided'}))
        sys.exit(1)
    
    url = sys.argv[1]
    result = scrape_contacts(url)
    print(json.dumps(result))
