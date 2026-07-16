// This script inserts unique questions into Supabase
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://fcvpogmctsjgcswzjytf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZjdnBvZ21jdHNqZ2Nzd3pqeXRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM0MTA0OTYsImV4cCI6MjA5ODk4NjQ5Nn0.W-2zI2Xgx12LXmV-15yD-lMXeVTQLCEuVDyODdccbjc';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// First, get exam IDs
async function getExamIds() {
  const { data: exams, error } = await supabase
    .from('exams')
    .select('id, title');
  
  if (error) {
    console.error('Error fetching exams:', error);
    return null;
  }
  
  const examIds = {};
  exams.forEach(exam => {
    examIds[exam.title] = exam.id;
  });
  
  console.log('Found exam series:');
  Object.entries(examIds).forEach(([title, id]) => {
    console.log(`  ${title}: ${id}`);
  });
  
  return examIds;
}

async function main() {
  try {
    const examIds = await getExamIds();
    
    if (!examIds) {
      console.error('Could not fetch exam IDs');
      process.exit(1);
    }
    
    console.log('\n✅ Successfully connected to Supabase');
    console.log('📊 Exam series ready for question insertion');
    
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

main();
