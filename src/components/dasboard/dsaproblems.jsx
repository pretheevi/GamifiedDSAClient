import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from "react-router-dom";
import NavBar from './navBar.jsx';
import API from '../../api/axios';
import ResponseHandler from './../../utils/responseHandler.js';
import './dashboard.css';
import { FaCheckCircle, FaClock, FaCircle } from "react-icons/fa";
import Timer from '../../utils/timers/timer.jsx';
import { notificationManager } from '../../utils/notification/notification.jsx';
import Instruction from './instruction.jsx';

function DsaProblems() {
  const navigation = useNavigate();
  const [problems, setProblems] = useState([]);
  const [allProblems, setAllProblems] = useState([]);
  const [filters, setFilters] = useState({ 
    topic: 'all', 
    difficulty: 'all',
    search: '',
    status: 'all'
  });
  const [timerRunning, setTimerRunning] = useState(false);
  const [currentProblemSolve, setCurrentProblemSolve] = useState({
    problem_id: null, 
    problem_url: ""
  }); 
  const [problemTouchedCount, setProblemTouchedCount] = useState(0);

  const getAllProblems = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await API.get('/api/home/getAllProblems', {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      });
      const data = response.data.data;
      setProblems(data);
      setAllProblems(data);
    } catch (error) {
      ResponseHandler.error(error);
      navigation("/");
    }
  };

  useEffect(() => {
    getAllProblems();
  }, []);

  const handleFilterChange = (value, key) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    let filtered = allProblems;

    // Convert filters to lowercase once for better performance
    const topicFilter = filters.topic.toLowerCase();
    const difficultyFilter = filters.difficulty.toLowerCase();

    if (filters.topic !== 'all') {
      filtered = filtered.filter(problem => 
        problem.topic?.toLowerCase().includes(topicFilter)
      );
    }

    if (filters.difficulty !== 'all') {
      filtered = filtered.filter(problem => 
        problem.difficulty?.toLowerCase() === difficultyFilter
      );
    }

    if (filters.search && filters.search.trim() !== '') {
      const searchTerm = filters.search.toLowerCase().trim();
      filtered = filtered.filter(problem => 
        problem.title?.toLowerCase().includes(searchTerm) ||
        problem.description?.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.status !== 'all') {
      const statusFilter = filters.status.toLowerCase();
      filtered = filtered.filter(problem => 
        problem.status?.toLowerCase() === statusFilter
      );
    }

    setProblems(filtered);
  }, [filters, allProblems]);

  const statusIcons = {
    "Solved": { icon: <FaCheckCircle color="green" />, label: "Completed" },
    "In Progress": { icon: <FaClock color="orange" />, label: "In Progress" },
    "Not Started": { icon: <FaCircle color="gray" />, label: "Not Started" },
  };

  const xpIcons = {
    10: { icon: '🪙', color: 'gray', label: 'Novice' },
    20: { icon: '💎', color: 'dodgerblue', label: 'Advanced' },
    30: { icon: '👑', color: 'gold', label: 'Elite' },
  };

  const problemLinkNavigate = (problemId, link) => {
    if (currentProblemSolve.problem_id && currentProblemSolve.problem_url) {
      notificationManager.error("Stop the timer before move to new problem");
    } else {
      setCurrentProblemSolve({problem_id: problemId, problem_url: link});
      setTimerRunning(true);
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  const statusSolved = async (problem_id, status) => {
    if (status === "not started") {
      notificationManager.error("Start solving a problem to mark it as solved");
      return;
    }

    if (status === "Solved") {
      notificationManager.info("Problem is already marked as solved");
      return;
    }

    if (timerRunning) {
      notificationManager.error("Stop the timer before marking problem as solved");
      return;
    } 

    try {
      const token = localStorage.getItem('token');
      const response = await API.post('/api/home/problemStatusSolved', {
        problem_id,
        status: "Solved"
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      });
      
      notificationManager.success("Problem marked as solved");
      setCurrentProblemSolve({problem_id: null, problem_url: ""});
      getAllProblems();
    } catch (error) {
      ResponseHandler.error(error);
      navigation("/");
    }
  };


  const freshStartCheck = () => {
    const filtered = allProblems.filter(prob => {
      if(prob.status !== 'not started') {
        return true;
      } else {
        return false;
      }
    });
    if (filtered.length > 0){
      setProblemTouchedCount(filtered.length);
    } 
  }

  useEffect(() => {
    freshStartCheck();
    console.log(problemTouchedCount)
  }, [allProblems]);


  return (
    <>
      <div className='container-wrapper'>

        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-12">
              <NavBar />
            </div>
          </div>

          <div>
            { problemTouchedCount === 0 && <Instruction problemTouchedCount={problemTouchedCount} setProblemTouchedCount={setProblemTouchedCount} />}
          </div>
        </div>

        <div className="container bg-container mt-4">
          <div className='timer-container'>
            <Timer 
              isRunning={timerRunning} 
              setIsRunning={setTimerRunning} 
              currentProblemSolve={currentProblemSolve} 
              setCurrentProblemSolve={setCurrentProblemSolve}
              getAllProblems={getAllProblems} 
            />
          </div>

          <div className="row">
            <div id='filters-container' className="col-12 mb-4 d-flex flex-wrap gap-4 align-items-center">
              <div className='select-container'>
                <label htmlFor="type" className="me-2">Data Type</label>
                <select 
                  name="type" 
                  id="type" 
                  value={filters.topic}
                  onChange={(e) => handleFilterChange(e.target.value, "topic")} 
                  className="form-select"
                >
                  <option value="all">All</option>
                  <option value="array">Array</option>
                  <option value="string">String</option>
                  <option value="linked list">Linked List</option>
                  <option value="stack">Stack</option>
                  <option value="queue">Queue</option>
                  <option value="tree">Tree</option>
                  <option value="graph">Graph</option>
                  <option value="two pointers">Two Pointers</option>
                  <option value="binary search">Binary Search</option>
                  <option value="matrix">Matrix</option>
                  <option value="hash table">Hash Table</option>
                  <option value="design">Design</option>
                  <option value="sliding window">Sliding Window</option>
                  <option value="backtracking">Backtracking</option>
                  <option value="dfs">DFS</option>
                  <option value="trie">Trie</option>
                  <option value="union find">Union Find</option>
                  <option value="greedy">Greedy</option>
                  <option value="dynamic programming">Dynamic Programming</option>
                  <option value="bit manipulation">Bit Manipulation</option>
                </select>
              </div>

              <div className='select-container'>
                <label htmlFor="difficulty" className="me-2">Difficulty</label>
                <select
                  name="difficulty"
                  id="difficulty"
                  value={filters.difficulty}
                  className="form-select"
                  onChange={(e) => handleFilterChange(e.target.value, "difficulty")}
                >
                  <option value="all">All</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div className='select-container'>
                <label htmlFor="status" className="me-2">Status</label>
                <select 
                  name="status" 
                  id="status"
                  value={filters.status}
                  className="form-select"
                  onChange={(e) => handleFilterChange(e.target.value, "status")}
                >
                  <option value="all">All</option>
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Solved">Solved</option>
                </select>
              </div>

              <div className='search-container'>
                <label htmlFor="search" className="me-2">Search</label>
                <input
                  type="text"
                  placeholder="Search problems..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange(e.target.value, "search")}
                  className="form-control"
                />
              </div>

              <div className='reset-btn-container d-flex align-items-center'>
                <button
                  className="btn btn-outline-dark ms-2 mt-4"
                  onClick={() => setFilters({ topic: "all", difficulty: "all", search: "", status: "all" })}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
          
          <div className="problems-container row g-4 mb-5">
            {problems.map((problem) => (
              <div key={problem.problem_id} className="col-12 col-md-6 col-lg-4">
                <div className="problem-card card p-3 h-100">
                  <div className="problem-header mb-2">
                    <h5 className="mb-1 cursor-pointer">{problem.title}</h5>
                    <small 
                      className="text-muted" 
                      onClick={() => problemLinkNavigate(problem.problem_id, problem.url)}
                    >
                      {problem.url}
                    </small>
                  </div>

                  <div className="badge-container mt-auto">
                    <span className="type-badge">{problem.topic}</span>
                    <span className="type-badge">{problem.difficulty}</span>
                    <span 
                      className="type-badge d-flex align-items-center gap-1" 
                      style={{ color: statusIcons[problem.status]?.color || 'black' }}
                      onClick={() => statusSolved(problem.problem_id, problem.status)}
                    >
                      <span className='d-flex'>{statusIcons[problem.status]?.icon || '❔'}</span>
                      <span className="text-capitalize">{problem.status}</span>
                    </span>

                    <span 
                      className="xp-text d-flex align-items-center gap-2" 
                      style={{ color: xpIcons[problem.xp_value]?.color || 'black' }}
                    >
                      <span className='d-flex'>{xpIcons[problem.xp_value]?.icon || '❔'}</span>
                      <span>{problem.xp_value} XP</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      
      </div>
    </>
  );
}

export default DsaProblems;
