import React, { useState, useEffect } from 'react';
import NavBar from '../dasboard/navBar';
import API from '../../api/axios';
import ResponseHandler from '../../utils/responseHandler';
import './profile.css';
import { FaSignOutAlt  } from "react-icons/fa";

import { 
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Profile(){
  const navigation = useNavigate();
  const [profileData, setProfileData] = useState({});
  const [problems, setProblems] = useState([]);
  
  const getProfileData = async () => {
    try{
      const response = await API.get('/api/home/getProfile', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        }
      });
      ResponseHandler.success(response);
      const data = response.data.data;

      const date = new Date(data.updated_at);
      const formatted_date = `${date.getMonth() + 1}-${date.getFullYear()}`;
      data.updated_at = formatted_date;

      setProfileData(data);
    } catch (error) {
      ResponseHandler.error(error);
    }
  };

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
    } catch (error) {
      ResponseHandler.error(error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigation('/login');
      return;
    }
    getProfileData();
    getAllProblems();
  }, []);

  // Chart Data Processing Functions
  const getStatusChartData = () => {
    const statusCount = problems.reduce((acc, problem) => {
      const status = problem.status || 'Not Started';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    return {
      labels: Object.keys(statusCount),
      datasets: [{
        data: Object.values(statusCount),
        backgroundColor: [
          '#10B981', // Green for Solved
          '#F59E0B', // Yellow for In Progress  
          '#6B7280'  // Gray for Not Started
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    };
  };

  const getDifficultyChartData = () => {
    const difficultyCount = problems.reduce((acc, problem) => {
      const difficulty = problem.difficulty || 'Unknown';
      acc[difficulty] = (acc[difficulty] || 0) + 1;
      return acc;
    }, {});

    return {
      labels: Object.keys(difficultyCount),
      datasets: [{
        label: 'Problems by Difficulty',
        data: Object.values(difficultyCount),
        backgroundColor: [
          '#10B981', // Green for Easy
          '#F59E0B', // Orange for Medium
          '#EF4444'  // Red for Hard
        ],
        borderWidth: 1
      }]
    };
  };

  const getTopicChartData = () => {
    const topicCount = problems.reduce((acc, problem) => {
      const topic = problem.topic || 'Other';
      acc[topic] = (acc[topic] || 0) + 1;
      return acc;
    }, {});

    // Get top 6 topics to avoid cluttered chart
    const sortedTopics = Object.entries(topicCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 6);

    return {
      labels: sortedTopics.map(([topic]) => topic),
      datasets: [{
        label: 'Problems by Topic',
        data: sortedTopics.map(([, count]) => count),
        backgroundColor: [
          '#8B5CF6', '#06B6D4', '#10B981', 
          '#F59E0B', '#EF4444', '#6366F1'
        ],
        borderWidth: 1
      }]
    };
  };

  // Chart Options
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigation('/login');
  }

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <NavBar />
          </div>
        </div>
      </div>
      
      <div className="container">
        {/* Profile Info Section */}
        <div className="row pt-4 mb-5">
          <div className="col-12 col-md-6 d-flex justify-content-center align-items-center">
            <img className='profile-picture' src="pic.png" alt="Profile" />
          </div>
          <div className='col-12 col-md-6'>
            <div className='d-flex justify-content-between'>
              <div>
                <h2>Name: {profileData?.username}</h2>
                <p>Email: {profileData?.email}</p>
                <p>Joined At: {profileData?.updated_at}</p>
              </div>
              <div className='logout' onClick={handleLogout}> <FaSignOutAlt /> Logout</div>
            </div>

            
            {/* Quick Stats */}
            <div className="stats-summary">
              <div className="stat-item">
                <h4>{problems.length}</h4>
                <p>Total Problems</p>
              </div>
              <div className="stat-item">
                <h4>{problems.filter(p => p.status === 'Solved').length}</h4>
                <p>Solved</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        {problems.length > 0 && (
          <>
            <div className="row mb-4">
              <div className="col-12">
                <h3 className="text-center mb-4">📊 Your Progress Analytics</h3>
              </div>
            </div>

            <div className="row g-4">
              {/* Status Distribution - Doughnut Chart */}
              <div className="col-12 col-md-6">
                <div className="chart-card">
                  <h5 className="chart-title">Problem Status</h5>
                  <div className="chart-container">
                    <Doughnut data={getStatusChartData()} options={doughnutOptions} />
                  </div>
                </div>
              </div>

              {/* Difficulty Distribution - Bar Chart */}
              <div className="col-12 col-md-6">
                <div className="chart-card">
                  <h5 className="chart-title">Difficulty Breakdown</h5>
                  <div className="chart-container">
                    <Bar data={getDifficultyChartData()} options={chartOptions} />
                  </div>
                </div>
              </div>

              {/* Topic Distribution - Bar Chart */}
              <div className="col-12">
                <div className="chart-card">
                  <h5 className="chart-title">Top Topics</h5>
                  <div className="chart-container">
                    <Bar data={getTopicChartData()} options={chartOptions} />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default Profile;
