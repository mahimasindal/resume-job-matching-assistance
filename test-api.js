const fs = require('fs');
const FormData = require('form-data');
const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  try {
    console.log('🚀 Testing Resume-Job Matching API\n');

    // Test 1: Analyze text-based resume and job description
    console.log('1. Testing text-based analysis...');
    const resumeText = fs.readFileSync('example-resume.txt', 'utf8');
    const jobDescription = fs.readFileSync('example-job-description.txt', 'utf8');

    const textAnalysisResponse = await fetch(`${BASE_URL}/matching/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jobDescription: jobDescription,
        resumeContent: resumeText,
      }),
    });

    if (textAnalysisResponse.ok) {
      const textResult = await textAnalysisResponse.json();
      console.log('✅ Text Analysis Result:');
      console.log(`   Match Score: ${textResult.matchScore}%`);
      console.log(`   Analysis: ${textResult.analysis.substring(0, 100)}...`);
      console.log(`   Missing Skills: ${textResult.missingSkills}`);
      console.log(`   Suggestions: ${textResult.suggestions.substring(0, 100)}...`);
    } else {
      console.log('❌ Text analysis failed:', textAnalysisResponse.statusText);
    }

    console.log('\n2. Testing file upload analysis...');
    
    // Test 2: Upload resume file
    const formData = new FormData();
    formData.append('file', fs.createReadStream('example-resume.txt'));
    formData.append('description', jobDescription);

    const uploadResponse = await fetch(`${BASE_URL}/matching/upload-resume`, {
      method: 'POST',
      body: formData,
    });

    if (uploadResponse.ok) {
      const uploadResult = await uploadResponse.json();
      console.log('✅ File Upload Analysis Result:');
      console.log(`   Match Score: ${uploadResult.matchScore}%`);
      console.log(`   Analysis: ${uploadResult.analysis.substring(0, 100)}...`);
    } else {
      console.log('❌ File upload analysis failed:', uploadResponse.statusText);
    }

    console.log('\n3. Testing skill extraction...');
    
    // Test 3: Extract skills from resume
    const skillsResponse = await fetch(`${BASE_URL}/matching/extract-skills?resumeText=${encodeURIComponent(resumeText)}`);
    
    if (skillsResponse.ok) {
      const skills = await skillsResponse.json();
      console.log('✅ Extracted Skills:');
      console.log(`   Skills: ${skills.join(', ')}`);
    } else {
      console.log('❌ Skill extraction failed:', skillsResponse.statusText);
    }

    console.log('\n4. Testing job requirements extraction...');
    
    // Test 4: Extract job requirements
    const requirementsResponse = await fetch(`${BASE_URL}/matching/extract-requirements?jobDescription=${encodeURIComponent(jobDescription)}`);
    
    if (requirementsResponse.ok) {
      const requirements = await requirementsResponse.json();
      console.log('✅ Extracted Job Requirements:');
      console.log(`   Requirements: ${requirements.join(', ')}`);
    } else {
      console.log('❌ Requirements extraction failed:', requirementsResponse.statusText);
    }

    console.log('\n🎉 API testing completed!');

  } catch (error) {
    console.error('❌ Error testing API:', error.message);
  }
}

// Check if server is running
async function checkServer() {
  try {
    const response = await fetch(`${BASE_URL}/matching/extract-skills?resumeText=test`);
    return true;
  } catch (error) {
    return false;
  }
}

async function main() {
  console.log('Checking if server is running...');
  const serverRunning = await checkServer();
  
  if (!serverRunning) {
    console.log('❌ Server is not running. Please start the server first:');
    console.log('   npm run start:dev');
    return;
  }
  
  await testAPI();
}

main();
