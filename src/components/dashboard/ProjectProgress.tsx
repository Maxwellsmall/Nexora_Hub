

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { project: "Vanguard Edge Comp-", progress: 65 },
  { project: "Prism DesignSyste…", progress: 75 },
  { project: "Meridian Treasury ", progress: 85 },
  { project: "NexCLI LocalDev R…", progress: 55 },
  { project: "Semantic Codebase", progress: 20 },
  
  
];

const ProjectProgress = () => {
  return (
    <div className="bg-[#191923] border border-slate-800 rounded-xl p-5 w-full">

      <h2 className="text-white font-semibold">
        Project Progress
      </h2>

      <p className="text-slate-400 text-sm mb-5">
      Completion percentage across active initiatives
      </p>

      <div className="w-full h-[220px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart 
          data={data}
          layout="vertical"
        //    barCategoryGap="25%"
          margin={{
            top: 5,
            right: 20,
            left: 20,
            bottom: 5
          }}
          >

            <CartesianGrid
              stroke="#30303c"
              horizontal={false}
            />

            <XAxis
              type="number"
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
            type="category"
            dataKey="project"
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
                width={110}
                tick={{ fontSize: 12 }}
                interval={0}
            />

            <Tooltip
            formatter={(value) => [`${value}%`, "Progress"]}
              contentStyle={{
                backgroundColor: "#191923",
                border: "1px solid #30303c",
                borderRadius: "8px",
                color: "#fff"
              }}
            />

            <Bar
               dataKey="progress"
              fill="#6366f1"
              radius={[0, 6, 6, 0]}
              barSize={30}
              
              
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default ProjectProgress;
