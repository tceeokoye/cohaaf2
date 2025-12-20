"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  DollarSign,
  Megaphone,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import { useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { jwtDecode } from "jwt-decode"; // ✅ named import
import { useSelector } from "react-redux";
import { RootState } from "@/store";

interface JwtPayload {
  exp: number;
}

const stats = [
  {
    title: "Total Donations",
    value: "₦10,500,000",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "bg-green-500",
  },
  {
    title: "Active Campaigns",
    value: "5",
    change: "+2",
    trend: "up",
    icon: Megaphone,
    color: "bg-secondary",
  },
  {
    title: "Total Volunteers",
    value: "128",
    change: "+8",
    trend: "up",
    icon: Users,
    color: "bg-primary",
  },
  {
    title: "Website Visitors",
    value: "12,450",
    change: "+25.3%",
    trend: "up",
    icon: Eye,
    color: "bg-accent",
  },
];

const recentDonations = [
  {
    name: "Anonymous",
    amount: "₦500,000",
    campaign: "Education for All",
    date: "2 hours ago",
  },
  {
    name: "Chika Okonkwo",
    amount: "₦150,000",
    campaign: "Clean Water",
    date: "5 hours ago",
  },
  {
    name: "Emmanuel Ade",
    amount: "₦75,000",
    campaign: "Healthcare",
    date: "1 day ago",
  },
  {
    name: "Grace Nwachukwu",
    amount: "₦250,000",
    campaign: "General Fund",
    date: "2 days ago",
  },
];

const recentActivities = [
  {
    action: "New campaign created",
    detail: "Rural Infrastructure Project",
    time: "1 hour ago",
  },
  {
    action: "Blog post published",
    detail: "2024 Impact Report",
    time: "3 hours ago",
  },
  {
    action: "Gallery updated",
    detail: "15 new photos added",
    time: "1 day ago",
  },
  {
    action: "Campaign completed",
    detail: "Food Security Program reached goal",
    time: "2 days ago",
  },
];

export default function Dashboard() {
  const router = useRouter();
  const token = useSelector((state: RootState) => state.token.token);
  useEffect(() => {
    if (!token) {
      toast.error("Login expired, redirecting...");
      router.push("/admin/auth/login");
      return;
    }
  }, [router, token]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with COHAAF.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card rounded-xl p-6 shadow-soft"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {stat.value}
                </p>
              </div>
              <div
                className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}
              >
                <stat.icon size={20} className="text-primary-foreground" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4">
              {stat.trend === "up" ? (
                <ArrowUpRight size={16} className="text-green-500" />
              ) : (
                <ArrowDownRight size={16} className="text-red-500" />
              )}
              <span
                className={
                  stat.trend === "up" ? "text-green-500" : "text-red-500"
                }
              >
                {stat.change}
              </span>
              <span className="text-muted-foreground text-sm">
                from last month
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Donations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="lg:col-span-2 bg-card rounded-xl p-6 shadow-soft"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">
              Recent Donations
            </h2>
            <Link href="/admin/dashboard/analytics">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>
          <div className="space-y-4">
            {recentDonations.map((donation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    {donation.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {donation.campaign}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">
                    {donation.amount}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {donation.date}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-card rounded-xl p-6 shadow-soft"
        >
          <h2 className="text-xl font-bold text-foreground mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link href="/admin/dashboard/campaigns">
              <Button variant="outline" className="w-full justify-start">
                <Megaphone size={18} />
                New Campaign
              </Button>
            </Link>
            <Link href="/admin/dashboard/blog">
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp size={18} />
                New Blog Post
              </Button>
            </Link>
            <Link href="/admin/dashboard/gallery">
              <Button variant="outline" className="w-full justify-start">
                <Eye size={18} />
                Upload Gallery
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-card rounded-xl p-6 shadow-soft"
      >
        <h2 className="text-xl font-bold text-foreground mb-6">
          Recent Activity
        </h2>
        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="flex items-start gap-4 pb-4 border-b border-border last:border-0"
            >
              <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-semibold text-foreground">
                  {activity.action}
                </p>
                <p className="text-sm text-muted-foreground">
                  {activity.detail}
                </p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {activity.time}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
